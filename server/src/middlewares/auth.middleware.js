const { getAuth } = require("../config/auth");
const { fromNodeHeaders } = require("better-auth/node");

const authMiddleware = async (req, res, next) => {
    try {
        const auth = getAuth();
        const session = await auth.api.getSession({
            headers: fromNodeHeaders(req.headers)
        });

        if (!session) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        req.headers['user-id'] = session.user.id;

        next();
    } catch (error) {
        console.error("Auth Middleware Error:", error);
        return res.status(401).json({ message: "Unauthorized" });
    }
};

module.exports = { authMiddleware };
