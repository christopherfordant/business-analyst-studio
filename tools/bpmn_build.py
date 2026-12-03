"""Generates the AS-IS and TO-BE BPMN 2.0 diagrams of the fictional claims case (with diagram layout, openable in bpmn.io).
Usage: python tools/bpmn_build.py  -> docs/cas-sinistres/bpmn/{as-is,to-be}.bpmn
Each node: (id, kind, label, lane, column). Times in labels are the case's fictional assumptions (docs/cas-sinistres/cadrage.md)."""
from pathlib import Path
from xml.sax.saxutils import escape

OUT = Path(__file__).resolve().parent.parent / 'docs' / 'cas-sinistres' / 'bpmn'
SIZE = {'start': (36, 36), 'end': (36, 36), 'catch': (36, 36), 'xor': (50, 50), 'task': (120, 80), 'user': (120, 80), 'service': (120, 80)}
TAG = {'start': 'startEvent', 'end': 'endEvent', 'catch': 'intermediateCatchEvent', 'xor': 'exclusiveGateway', 'task': 'task', 'user': 'userTask', 'service': 'serviceTask'}
LANE_H, COL_W, X0, POOL_LABEL = 150, 160, 190, 30

PROCESSES = {
    'as-is': {
        'name': 'Gestion d’un sinistre simple, AS-IS (cas fictif)',
        'lanes': ['Assuré', 'Gestionnaire sinistres', 'Responsable de délégation'],
        'nodes': [
            ('start', 'start', 'Sinistre déclaré (téléphone ou e-mail)', 0, 0),
            ('saisir', 'user', 'Saisir la déclaration (6 min)', 1, 1),
            ('verifier', 'user', 'Vérifier la complétude des pièces (8 min)', 1, 2),
            ('complet', 'xor', 'Dossier complet ?', 1, 3),
            ('relancer', 'user', 'Relancer l’assuré par e-mail', 1, 4),
            ('pieces', 'catch', 'Pièces reçues', 0, 4),
            ('instruire', 'user', 'Instruire : garanties, franchise, montant (10 min)', 1, 5),
            ('seuil', 'xor', 'Montant > seuil de délégation ?', 1, 6),
            ('valider', 'user', 'Valider le règlement', 2, 7),
            ('fusion', 'xor', '', 1, 8),
            ('decider', 'user', 'Décider : accord ou refus (3 min)', 1, 9),
            ('informer', 'user', 'Informer l’assuré par courrier ou e-mail (3 min)', 1, 10),
            ('fin', 'end', 'Assuré informé', 0, 11),
        ],
        'flows': [
            ('start', 'saisir', ''), ('saisir', 'verifier', ''), ('verifier', 'complet', ''),
            ('complet', 'relancer', 'Non'), ('relancer', 'pieces', ''), ('pieces', 'verifier', ''),
            ('complet', 'instruire', 'Oui'), ('instruire', 'seuil', ''),
            ('seuil', 'valider', 'Oui'), ('valider', 'fusion', ''), ('seuil', 'fusion', 'Non'),
            ('fusion', 'decider', ''), ('decider', 'informer', ''), ('informer', 'fin', ''),
        ],
    },
    'to-be': {
        'name': 'Gestion d’un sinistre simple, TO-BE (cas fictif)',
        'lanes': ['Assuré', 'Outil de gestion des sinistres', 'Gestionnaire sinistres', 'Responsable de délégation'],
        'nodes': [
            ('start', 'start', 'Déclaration en ligne avec pièces', 0, 0),
            ('preremplir', 'service', 'Pré-remplir le dossier depuis la déclaration', 1, 1),
            ('controler', 'user', 'Contrôler la saisie pré-remplie (4 min)', 2, 2),
            ('completude', 'service', 'Contrôle automatique de complétude', 1, 3),
            ('complet', 'xor', 'Dossier complet ?', 1, 4),
            ('relance', 'service', 'Relance automatique avec liste des pièces', 1, 5),
            ('pieces', 'catch', 'Pièces déposées en ligne', 0, 5),
            ('alertes', 'user', 'Vérifier les alertes de complétude (5 min)', 2, 6),
            ('instruire', 'user', 'Instruire : garanties, franchise, montant (10 min)', 2, 7),
            ('seuil', 'xor', 'Montant > seuil de délégation ?', 2, 8),
            ('valider', 'user', 'Valider le règlement', 3, 9),
            ('fusion', 'xor', '', 2, 10),
            ('decider', 'user', 'Décider : accord ou refus (3 min)', 2, 11),
            ('relire', 'user', 'Relire la notification générée (2 min)', 2, 12),
            ('notifier', 'service', 'Notifier l’assuré (e-mail et espace client)', 1, 13),
            ('fin', 'end', 'Assuré informé', 0, 14),
        ],
        'flows': [
            ('start', 'preremplir', ''), ('preremplir', 'controler', ''), ('controler', 'completude', ''), ('completude', 'complet', ''),
            ('complet', 'relance', 'Non'), ('relance', 'pieces', ''), ('pieces', 'completude', ''),
            ('complet', 'alertes', 'Oui'), ('alertes', 'instruire', ''), ('instruire', 'seuil', ''),
            ('seuil', 'valider', 'Oui'), ('valider', 'fusion', ''), ('seuil', 'fusion', 'Non'),
            ('fusion', 'decider', ''), ('decider', 'relire', ''), ('relire', 'notifier', ''), ('notifier', 'fin', ''),
        ],
    },
}


def build(key, spec):
    nodes = {n[0]: n for n in spec['nodes']}
    lanes, cols = spec['lanes'], max(n[4] for n in spec['nodes']) + 1
    pool_w = POOL_LABEL + 30 + cols * COL_W + 40
    box = {}
    for nid, kind, _, lane, col in spec['nodes']:
        w, h = SIZE[kind]
        cx, cy = X0 + col * COL_W + 60, 80 + lane * LANE_H + LANE_H / 2
        box[nid] = (cx - w / 2, cy - h / 2, w, h)
    incoming, outgoing = {}, {}
    for i, (a, b, _) in enumerate(spec['flows']):
        outgoing.setdefault(a, []).append(f'f{i}'); incoming.setdefault(b, []).append(f'f{i}')

    def waypoints(a, b):
        ax, ay, aw, ah = box[a]; bx, by, bw, bh = box[b]
        if nodes[a][1] == 'xor' and nodes[a][3] != nodes[b][3] and bx >= ax + aw:  # gateway to another lane: leave vertically
            down = by > ay; s = (ax + aw / 2, ay + ah if down else ay)
            return [s, (s[0], by + bh / 2), (bx, by + bh / 2)]
        if bx + bw <= ax and nodes[a][3] < nodes[b][3]:  # loop back from an upper lane: left, then down into the target
            return [(ax, ay + ah / 2), (bx + bw / 2, ay + ah / 2), (bx + bw / 2, by)]
        blocked = [n for n in spec['nodes'] if n[3] == nodes[a][3] and n[0] not in (a, b) and ax + aw < box[n[0]][0] < bx]
        if bx >= ax + aw and nodes[a][3] == nodes[b][3] and blocked:  # same lane, a step in between: pass below it
            low = max(ay + ah, by + bh) + 22
            return [(ax + aw / 2, ay + ah), (ax + aw / 2, low), (bx + bw / 2, low), (bx + bw / 2, by + bh)]
        if bx >= ax + aw:  # forward
            s, t = (ax + aw, ay + ah / 2), (bx, by + bh / 2)
            if abs(s[1] - t[1]) < 1: return [s, t]
            mx = (s[0] + t[0]) / 2
            return [s, (mx, s[1]), (mx, t[1]), t]
        if abs((ax + aw / 2) - (bx + bw / 2)) < 1:  # same column: vertical
            return [(ax + aw / 2, ay if by < ay else ay + ah), (bx + bw / 2, by + bh if by < ay else by)]
        s, t = (ax + aw / 2, ay), (bx + bw / 2, by)  # backward: go over the top of both shapes
        top = min(ay, by) - 25
        return [s, (s[0], top), (t[0], top), t]

    p = [f'<?xml version="1.0" encoding="UTF-8"?>',
         '<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" '
         'xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" '
         f'id="defs-{key}" targetNamespace="https://github.com/christopherfordant/business-analyst-studio" exporter="tools/bpmn_build.py">',
         f'  <bpmn:collaboration id="collab-{key}"><bpmn:participant id="pool-{key}" name="{escape(spec["name"])}" processRef="proc-{key}"/></bpmn:collaboration>',
         f'  <bpmn:process id="proc-{key}" isExecutable="false">',
         f'    <bpmn:laneSet id="lanes-{key}">']
    for i, name in enumerate(lanes):
        refs = ''.join(f'<bpmn:flowNodeRef>{n[0]}</bpmn:flowNodeRef>' for n in spec['nodes'] if n[3] == i)
        p.append(f'      <bpmn:lane id="lane{i}" name="{escape(name)}">{refs}</bpmn:lane>')
    p.append('    </bpmn:laneSet>')
    for nid, kind, label, _, _ in spec['nodes']:
        inner = ''.join(f'<bpmn:incoming>{f}</bpmn:incoming>' for f in incoming.get(nid, [])) + ''.join(f'<bpmn:outgoing>{f}</bpmn:outgoing>' for f in outgoing.get(nid, []))
        if kind == 'catch': inner += f'<bpmn:messageEventDefinition id="med-{nid}"/>'
        p.append(f'    <bpmn:{TAG[kind]} id="{nid}" name="{escape(label)}">{inner}</bpmn:{TAG[kind]}>')
    for i, (a, b, label) in enumerate(spec['flows']):
        p.append(f'    <bpmn:sequenceFlow id="f{i}" name="{escape(label)}" sourceRef="{a}" targetRef="{b}"/>')
    p += ['  </bpmn:process>', f'  <bpmndi:BPMNDiagram id="dia-{key}"><bpmndi:BPMNPlane id="plane-{key}" bpmnElement="collab-{key}">',
          f'    <bpmndi:BPMNShape id="pool-{key}_di" bpmnElement="pool-{key}" isHorizontal="true"><dc:Bounds x="{X0 - 60 - POOL_LABEL}" y="80" width="{pool_w}" height="{len(lanes) * LANE_H}"/></bpmndi:BPMNShape>']
    for i in range(len(lanes)):
        p.append(f'    <bpmndi:BPMNShape id="lane{i}_di" bpmnElement="lane{i}" isHorizontal="true"><dc:Bounds x="{X0 - 60}" y="{80 + i * LANE_H}" width="{pool_w - POOL_LABEL}" height="{LANE_H}"/></bpmndi:BPMNShape>')
    for nid, kind, *_ in spec['nodes']:
        x, y, w, h = box[nid]
        extra = ' isMarkerVisible="true"' if kind == 'xor' else ''
        p.append(f'    <bpmndi:BPMNShape id="{nid}_di" bpmnElement="{nid}"{extra}><dc:Bounds x="{x:.0f}" y="{y:.0f}" width="{w}" height="{h}"/></bpmndi:BPMNShape>')
    for i, (a, b, _) in enumerate(spec['flows']):
        pts = ''.join(f'<di:waypoint x="{x:.0f}" y="{y:.0f}"/>' for x, y in waypoints(a, b))
        p.append(f'    <bpmndi:BPMNEdge id="f{i}_di" bpmnElement="f{i}">{pts}</bpmndi:BPMNEdge>')
    p += ['  </bpmndi:BPMNPlane></bpmndi:BPMNDiagram>', '</bpmn:definitions>', '']
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f'{key}.bpmn').write_text('\n'.join(p), encoding='utf-8')
    return len(spec['nodes']), len(spec['flows'])


if __name__ == '__main__':
    for k, s in PROCESSES.items(): print(k, *build(k, s))
