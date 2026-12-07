import {type FullConfig} from '@playwright/test'
import {exec} from 'child_process'

export default async function globalTeardown(config:FullConfig) {
    console.log("[INFO]: Teardown is starting...");

    if(process.env.RUNNER?.toString()==="LOCAL")
    {
        console.log(">> Local run detected-statring Allure server...");
        exec("allure server",(error,stdout,stderr)=>{
            if(error)
            {console.error("ERROR: Starting Allure server:", error.message)}
        })
    }
    console.log("[INFO]: Completed the global teardown process...");
}