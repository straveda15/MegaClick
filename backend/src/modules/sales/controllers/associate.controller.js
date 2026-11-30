import * as associateService from "../services/associate.service.js";
import { associateWithUsSchema } from "../validation/sales.validation.js";

export const handleAssociateWithUs = async (req, res, next) => {
  try {
    const { error, value } = associateWithUsSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details.map((detail) => detail.message).join("; "),
      });
    }

    const application = await associateService.createAssociateApplication(value);
    return res.status(201).json({
      success: true,
      message: "Your Associate With Us application has been submitted successfully.",
      data: application,
    });
  } catch (error) {
    return next(error);
  }
};
