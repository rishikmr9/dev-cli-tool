import fs from "fs";

import { Command } from "commander";
import chalk from "chalk";

import { VirtualHostConfig } from "./VirtualHostConfig.js";






export default class App{


    constructor(){

        const program = new Command();


        program
        .name("dev");

        program.command("VirtualHost")
        .description("setup a virtual host on xampp")

        .argument("<name>", "Name of your website e.g portfolio. Added as a comment in config")
        .option("--serverName <string>", "server name of your website")

        .action((name, options) => {
            
            VirtualHostConfig.writeConfig(name, options.serverName);

        });



        program.parse();

    }
    


}
