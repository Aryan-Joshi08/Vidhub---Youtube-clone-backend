import { Router } from "express";
import {upload} from "../middlewares/multer.middlewares.js";
import { verifyJWT } from "../middlewares/auth.middlewares.js";
import {
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  changeCurrentPassword,
  getCurrentUser,
  updateAccountDetails,
  updateUserAvatar,
  updateUserCoverImage,
  getUserChannelProfile,
  getWatchHistory
} from "../controllers/user.controllers.js";

const router = Router()

router.route("/register").post(
    upload.fields([
        {
          name: "avatar",
          maxCount: 1
        }, {
            name: "coverImage",
            maxCount: 1
        }
        
    ]),
    
    registerUser
)
router.route("/login").post(loginUser)
router.route("/logout").post(verifyJWT, logoutUser)
router.post("/test-upload", upload.single("avatar"), (req, res) => {
    console.log("req.file =>", req.file);
    console.log("req.body =>", req.body);
    res.json({ file: req.file, body: req.body });
  });
  router.route("/refresh-token").post(refreshAccessToken)
  router.route("/change-password").post(verifyJWT, changeCurrentPassword)
  router.route("/current-user").get(verifyJWT, getCurrentUser)
  router.route("/update-account").patch(verifyJWT, updateAccountDetails)
  
  router.route("/avatar").patch(verifyJWT, upload.single("avatar"), updateUserAvatar)
  router.route("/cover-image").patch(verifyJWT, upload.single("coverImage"), updateUserCoverImage)
  
  router.route("/c/:username").get(verifyJWT, getUserChannelProfile)
  router.route("/history").get(verifyJWT, getWatchHistory)

export default router