import Mailgen  from "mailgen";
import nodemailer from 'nodemailer';

const sendEmail = async (options) =>{
    const mailGenerator= new Mailgen({
        theme : "default",
        product :{
            name : "Task manager",
            link : "https://taskmanager.com"
        }
    })
    const emailTextual = mailGenerator.generatePlainText(options.mailgenContent)
    const emailhtml = mailGenerator.generate(                            // genarate text to support html
      options.mailgenContent
    );
const transporter = nodemailer.createTransport({
  host: process.env.MAILTRAP_SMTP_HOST,
  port: process.env.MAILTRAP_SMTP_PORT,
  auth: {
    user: process.env.MAILTRAP_SMTP_USER,
    pass: process.env.MAILTRAP_SMTP_PASS,
  },
});
const mail ={
    from : "mail.taskmanager@example.com",
    to : options.email,
    text :emailTextual ,
    html : emailhtml
}
try {
    await transporter.sendMail(mail)
} catch (error) {
    console.error("email service faild silently .Make sure that you have provided your mailtrap credentials int the .env file")
}

}




const emailVerificationMailgenContent = (username , verificationUrl) =>{
    return {
      body: {
        name: username,
        intro: 'hello i am hidden , calling you from mail.js ',
        action: {
          instructions: 'To verify email, click on the button',
          button: {
            color: '#22BC66', // Optional action button color
            text: 'Verify your account',
            link: verificationUrl, //'https://mailgen.js/confirm?s=d9729feb74992cc3482b350163a1a010',
          },
        },
        outro:
          "Need help, or have questions? Just reply to this email, we'd love to help.",
      },
    };
}

const forgotPasswordMailgenContent = (username, password) => {
  return {
    body: {
      name: username,
      intro: "We got a request to reset the password of your account",
      action: {
        instructions: "To reset your password click on the following button or link",
        button: {
          color: '#22BC66', // Optional action button color
          text: 'Reset Password',
          link: verificationUrl, //'https://mailgen.js/confirm?s=d9729feb74992cc3482b350163a1a010',
        },
      },
      outro:
        "Need help, or have questions? Just reply to this email, we'd love to help.",
    },
  };
};

export {
    emailVerificationMailgenContent ,
    forgotPasswordMailgenContent,
    sendEmail
} 