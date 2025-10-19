/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/
import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";
inquirer
    .prompt([
        {   message: "Enter the URL you want to turn into a QR code: ",
            type: "input",
            name: "user-input-url"
        }])
    .then((answers)=> {
        const svg_img = qr.image(answers["user-input-url"]);
        svg_img.pipe(fs.createWriteStream("qrcode.png"));
        fs.writeFile("user-input.txt", answers["user-input-url"], (err)=> {
            if (err) throw err;
            console.log("The file has been saved!");
        });
    }).catch((error)=> {
        console.log(error);
    });

