import express from "express"
const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        code: 200,
        message: 'successfully',
        data: "System Is healty"
    })
})

export default router;