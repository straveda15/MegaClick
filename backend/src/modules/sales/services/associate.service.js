import AssociateApplication from "../models/associateApplication.model.js";
import { getContactRecipients, getSmtpAccountForIndex } from "../../../shared/infrastructure/mailer.js";
import { nextRoundRobinIndex } from "./roundRobin.service.js";
import { sendAssociateNotification } from "../mailers/associate.mailer.js";
import logger from "../../../shared/infrastructure/logger.js";

export const createAssociateApplication = async (data) => {
  const application = await AssociateApplication.create(data);
  const recipients = getContactRecipients();

  if (!recipients.length) {
    logger.warn("[associate-with-us] CONTACT_RECIPIENTS is not configured; notification skipped.");
  } else {
    try {
      const index = await nextRoundRobinIndex("associate_round_robin", recipients.length);
      void sendAssociateNotification({
        application: data,
        recipient: recipients[index],
        smtpAccount: getSmtpAccountForIndex(index),
      }).then((sent) => {
        if (!sent) logger.warn("[associate-with-us] Notification email could not be sent.");
      }).catch((error) => {
        logger.error("[associate-with-us] Notification email failed.", { error: error.message });
      });
    } catch (error) {
      logger.error("[associate-with-us] Notification email failed.", { error: error.message });
    }
  }

  return application;
};
