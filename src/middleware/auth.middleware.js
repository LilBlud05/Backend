import jwt from "jsonwebtoken"

export const authenticated = (req, res, next) => {
    
    const header = req.headers.authorization

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Unauthorized access"
        })
    }

    const token = header.split(" ")(1)

    if (!token){
        return res.status(401).json({
            message: "Token not provided"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded

        next()
    } catch (error) {
        return res.status(403).json({
            message: "Invalid token"
        })
        
    }
}