import { sendFromAccount } from "../../../shared/infrastructure/mailer.js";

const esc = (value = "") => String(value).replace(/[&<>"']/g, (char) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char])
);

export const sendAssociateNotification = async ({ application, recipient, smtpAccount }) => {
  const rows = [
    ["Name", application.full_name], ["Phone", application.phone], ["Email", application.email],
    ["Profession", application.profession], ["Firm", application.firm_name],
    ["Experience (years)", application.experience_years], ["LinkedIn", application.linkedin_profile || "Not provided"],
    ["Website", application.website || "Not provided"], ["Pincode", application.pincode],
    ["City", application.city], ["State", application.state], ["Expertise", application.expertise.join(", ")],
  ];
  const text = `Associate With Us application\n\n${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}`;
  const htmlRows = rows.map(([label, value]) => `<tr><th align="left">${esc(label)}</th><td>${esc(value)}</td></tr>`).join("");
  return sendFromAccount(smtpAccount, {
    to: recipient,
    subject: `Associate With Us application: ${application.full_name}`,
    text,
    html: `<!doctype html><html><body><h2>Associate With Us application</h2><table cellpadding="6">${htmlRows}</table></body></html>`,
    replyTo: application.email,
  });
};
