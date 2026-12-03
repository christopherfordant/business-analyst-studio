import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir:'./tests',testMatch:'*.spec.js',workers:1,timeout:60000,expect:{timeout:20000},
  use:{baseURL:'http://127.0.0.1:5173',channel:'msedge',headless:true,viewport:{width:1440,height:1000},
    launchOptions:{args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']},screenshot:'only-on-failure'},
  reporter:[['list'],['json',{outputFile:'../artifacts/atelier-3d/playwright-results.json'}]],
  outputDir:'../artifacts/atelier-3d/test-output',
  webServer:{command:'npm run dev',url:'http://127.0.0.1:5173',reuseExistingServer:true},
});
