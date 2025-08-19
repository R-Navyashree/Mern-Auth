import { mailtrapclient, sender } from "./mailtrap.config.js";
import { VERIFICATION_EMAIL_TEMPLATE } from "./emailTemplate.js";




export const sendVerificationEmail = async (email, verificationToken) => {
  const recipient = [{ email }];
  try {
    const response = await mailtrapclient.send({
      from: sender,
      to: recipient,
      subject: "Email Verification",
      html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
      category: "Email Verification"
    });

    console.log("✅ Email sent successfully:", response);
    return response;
  } catch (error) {
    console.error("❌ Error sending verification email:", error);
    throw new Error("Failed to send verification email");
  }
};


export const sendWelcomeemail= async (email,name) => {
    const recipient = [{ email }];
    try {
        const mailtrapclient= await mailtrapclient.send({
        from: sender,
        to: recipient,
        subject: "Welcome to Our Service",
        template_uuid: "f1f97311-ae1d-40cf-b550-449301b85b81",
         template_variables: {
      company_info_name: "Company",
      name: name,
    }

        });
    
        console.log("✅ Welcome email sent successfully:", response);
        return response;
    } catch (error) {
        console.error("❌ Error sending welcome email:", error);
        throw new Error("Failed to send welcome email");
    }
    }


