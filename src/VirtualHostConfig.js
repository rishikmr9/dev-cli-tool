import fs from "fs";
import chalk from "chalk";





export class VirtualHostConfig{


    static #filePath = `C:\\xampp\\apache\\conf\\extra\\httpd-vhosts.conf`;





    static template(name, serverName, path){
        return `
## ${name}
<VirtualHost *:80>
\tDocumentRoot "${path}"
\tServerName ${serverName}
\t<Directory "${path}">
\t\tOptions Indexes FollowSymLinks Includes ExecCGI
\t\tAllowOverride All
\t\tRequire all granted
\t</Directory>
</VirtualHost>`;

    }





    static getFilePath(){
        return this.#filePath;
    }





    static writeConfig(name, serverName){

        let configPath = this.getFilePath();
        if(!fs.existsSync(configPath)) { throw "cannot find virtualhost config file"; }

    
        
        let template = VirtualHostConfig.template(name, serverName, process.cwd());

        /* write the configuration in xampp's config file  */
        try {
            fs.appendFileSync(this.getFilePath(), template);
            console.log(chalk.bgGreenBright(`Virtualhost setup on ${serverName}`));
            
        } catch (error) {
            console.log(chalk.bgRed("Couldn't write in config file"));
        }
        
    }

}