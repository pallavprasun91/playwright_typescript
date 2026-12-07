import {test as base} from '@playwright/test'

export type EnvConfig={
    envName:string;
    appURL:string;
    katalonURL:string;
    nopCommerceURL:string;
    dbConfig:{};
};

export const test=base.extend<EnvConfig>({
    envName:["test",{option:true}],
    appURL:["",{option:true}],
    katalonURL:["",{option:true}],
    nopCommerceURL:["",{option:true}],
    dbConfig:[{},{option:true}]
});
