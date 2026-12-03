"""Original architectural assets, generated locally with Blender. No paid assets.
Blender Z-up -> glTF Y-up. Height animation stays in the application, not in this render.
"""
import bpy, math, os, sys
from mathutils import Vector

ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.path.join(ROOT,'public','models')
ART=os.path.abspath(os.path.join(ROOT,'..','artifacts','atelier-3d'))
os.makedirs(OUT,exist_ok=True); os.makedirs(ART,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)

def material(name,color,metallic=.2,roughness=.32):
    m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Metallic'].default_value=metallic;p.inputs['Roughness'].default_value=roughness
    return m

paint=material('Facade_Paint',(0.55,.55,.55),.22,.31)
side=material('Facade_Shoulder',(.38,.38,.38),.25,.36)
roof=material('Roof_Coping',(.7,.7,.7),.4,.29)
recess=material('Recess_Shadow',(.025,.034,.04),.2,.46)
glass=material('Glazing',(.08,.14,.17),.65,.21)
brass=material('Metal_Trim',(.5,.4,.25),.65,.26)
parts=[]

def block(name,loc,dimensions,mat,bevel=.014):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
    o=bpy.context.object;o.name=name;o.dimensions=dimensions
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.data.materials.append(mat)
    if bevel:
        mod=o.modifiers.new('Precision edge bevel','BEVEL');mod.width=bevel;mod.segments=3
        mod.affect='EDGES'
        mod.harden_normals=True
        bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=mod.name)
    for p in o.data.polygons:p.use_smooth=True
    mod=o.modifiers.new('Weighted architectural normals','WEIGHTED_NORMAL');mod.keep_sharp=True;mod.weight=50
    bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=mod.name)
    parts.append(o);return o

def mass(name,x,y,width,depth,height,mat=paint):
    block(name,(x,y,height/2),(width,depth,height),mat,.018)
    block(name+' recessed roof',(x,y,height+.014),(width*.87,depth*.87,.028),recess,.008)
    # Actual modeled coping surrounding the inset roof, not a painted line.
    for sx in (-1,1):block(name+' roof edge X',(x+sx*(width/2-.022),y,height+.04),(.042,depth,.07),roof,.008)
    for sy in (-1,1):block(name+' roof edge Y',(x,y+sy*(depth/2-.022),height+.04),(width,.042,.07),roof,.008)

def facade_ribs(x,y,w,d,h,variant):
    # Raised fins, recessed channels and backing panels have real depth.
    n=4 if variant==0 else 3
    for i in range(n):
        px=x-w*.36+i*w*.72/max(1,n-1)
        block('Front recessed channel',(px,y-d/2-.008,h*.49),(.055,.016,h*.92),recess,.003)
        block('Front vertical pilaster',(px-.027,y-d/2-.025,h*.48),(.026,.05,h*.94),paint,.006)
    for i in range(3):
        py=y-d*.3+i*d*.3
        block('Side recessed channel',(x+w/2+.006,py,h*.485),(.018,.045,h*.91),recess,.003)
        block('Side projecting rib',(x+w/2+.022,py+.025,h*.48),(.048,.026,h*.94),side,.005)
    # Sparse façade panel joints, kept subtle like the source's solid sculpted towers.
    for i in range(1,7):
        z=h*i/7
        block('Panel reveal',(x,y-d/2-.019,z),(w*.92,.012,.008),side,.002)

def join_by_material(objects):
    result=[]
    groups={}
    for o in objects:groups.setdefault(o.active_material,[]).append(o)
    for mat,group in groups.items():
        bpy.ops.object.select_all(action='DESELECT')
        for o in group:o.select_set(True)
        bpy.context.view_layer.objects.active=group[0];bpy.ops.object.join()
        o=bpy.context.object;o.name=mat.name;result.append(o)
    return result

assets=[]
for variant,name in enumerate(['monolith','terraced','crystal']):
    parts=[]
    if variant==0:
        mass('Central monolith',0,0,.62,.65,4.2)
        mass('Setback shoulder left',-.39,.05,.22,.52,3.7,side)
        mass('Setback shoulder right',.4,.1,.24,.46,3.95)
        mass('Low service annex',.38,-.3,.22,.26,2.4,side)
        facade_ribs(0,0,.62,.65,4.2,variant)
    elif variant==1:
        mass('High shaft',-.12,.06,.52,.57,4.1)
        mass('Terrace 01',.3,.07,.29,.55,3.45)
        mass('Terrace 02',.35,-.28,.3,.2,2.75,side)
        mass('Terrace 03',-.23,-.33,.4,.2,1.9)
        facade_ribs(-.12,.06,.52,.57,4.1,variant)
        for z in [2.77,3.47]:block('Terrace brass reveal',(.3,-.08,z),(.3,.03,.025),brass,.005)
    else:
        mass('Crystal shaft',-.05,.07,.5,.56,4.15)
        mass('Blue secondary shaft',.29,.17,.22,.38,3.7,side)
        mass('Blue forward shaft',-.3,-.25,.26,.23,3.1)
        mass('Blue low shaft',.29,-.22,.2,.3,2.3,side)
        facade_ribs(-.05,.07,.5,.56,4.15,variant)
        for i in range(3):block('Glazed vertical recess',(-.21+i*.16,-.222,2.11),(.07,.016,3.9),glass,.004)
    # Roof HVAC is geometry with inset slats, kept inside the highest coping.
    for k in range(3):block('Roof ventilation louvre',(-.16+k*.12,.02,4.15 if variant==1 else 4.2),(.07,.2,.025),glass,.004)
    parts=join_by_material(parts)
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts:o.select_set(True)
    bpy.context.view_layer.objects.active=parts[0]
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,name+'.glb'),export_format='GLB',use_selection=True,export_yup=True,export_apply=True,export_animations=False)
    offset=(variant-1)*2.1
    # Studio preview colors; exported models are recolored by their semantic materials in Three.js.
    color=[(.95,.23,.055),(.95,.5,.09),(.045,.65,.8)][variant]
    for o in parts:
        if o.active_material.name.startswith('Facade'):
            m=o.active_material.copy();m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(*color,1);o.data.materials.clear();o.data.materials.append(m)
        o.location.x+=offset
    assets.extend(parts)

# External-engine evidence, not used as a substitute for interactive geometry.
parts=[]
ground=material('Studio graphite',(.014,.025,.028),.2,.4)
block('Presentation plinth',(0,0,-.17),(7.5,3.5,.3),ground,.09)
world=bpy.data.worlds.new('Dark studio');bpy.context.scene.world=world;world.use_nodes=True
world.node_tree.nodes['Background'].inputs[0].default_value=(.025,.035,.04,1)
world.node_tree.nodes['Background'].inputs[1].default_value=.4
def area(name,loc,energy,color,size):
    bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=name;o.data.energy=energy;o.data.color=color;o.data.shape='DISK';o.data.size=size
    o.rotation_euler=(Vector((0,0,2))-o.location).to_track_quat('-Z','Y').to_euler()
area('Warm large softbox',(-4,-5,8),1100,(1,.78,.56),5)
area('Cyan rim',(5,2,6),1300,(.42,.8,1),4)
area('Top strip',(0,4,9),900,(1,.9,.76),3)
bpy.ops.object.camera_add(location=(8,-12,8));camera=bpy.context.object
camera.rotation_euler=(Vector((0,0,1.9))-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO';camera.data.ortho_scale=9.5;bpy.context.scene.camera=camera
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=32
scene.cycles.use_denoising=True;scene.render.resolution_x=1200;scene.render.resolution_y=900;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.join(ART,'blender-towers-studio.png')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ART,'towers-studio.blend'))
bpy.ops.render.render(write_still=True)
print('ATELIER_ASSETS_READY',OUT)
