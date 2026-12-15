import {test as base} from '@playwright/test'

export type EnvConfig={
    envName:string;
    appURL:string;
    katalonURL:string;
    nopCommerceURL:string;
    dbConfig:{};
};

export const test=base.extend<{}, EnvConfig & {envConfig: EnvConfig}>({
    envName:["test",{option:true,scope:"worker"}],
    appURL:["",{option:true,scope:"worker"}],
    katalonURL:["",{option:true,scope:"worker"}],
    nopCommerceURL:["",{option:true,scope:"worker"}],
    dbConfig:[{},{option:true,scope:"worker"}],
    envConfig: [async ({envName, appURL, katalonURL, nopCommerceURL, dbConfig}, use) => {
        await use({envName, appURL, katalonURL, nopCommerceURL, dbConfig});
    }, {scope:"worker"}]
});