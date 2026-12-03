
import express from "express";

import createAmbassadorController from "../controllers/ambassadorControllers/createAmbassador.controller.js";
import getAllAmbassadorsController from "../controllers/ambassadorControllers/getAllAmbassador.controller.js";
import getAmbassadorByIdController from "../controllers/ambassadorControllers/getAmbassadorById.controller.js";
import updateAmbassadorController from "../controllers/ambassadorControllers/updateAmbassador.controller.js";
import deleteAmbassadorController from "../controllers/ambassadorControllers/deleteAmbassador.controller.js";

import validate from "../middleware/validate.middleware.js";

import {
  createAmbassadorSchema,
  updateAmbassadorSchema,
  patchAmbassadorSchema,
} from "../validators/ambassador.validator.js";

const router = express.Router();

router.post(
  "/create",
  validate(createAmbassadorSchema),
  createAmbassadorController
);

router.get("/get-all", getAllAmbassadorsController);

router.get("/get-by/:id", getAmbassadorByIdController);

router.patch("/test", (req, res) => {
  res.json({ message: "PATCH route is working" });
});

router.patch(
  "/update/:id",
  validate(patchAmbassadorSchema),
  updateAmbassadorController
);

router.delete("/delete/:id", deleteAmbassadorController);

export default router;


