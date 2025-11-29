import sql from "../configs/db.js";


export const getUserCreations = async (req, res)=>{
    try {
        const {userId} = req.auth()

        const creations = await sql`SELECT * FROM creations WHERE user_id = ${userId} ORDER BY 
        created_at DESC`;
        res.json({success:true, creations});
    } catch (error) {
        res.json({success:false, message: error.message});       
    }
}


export const getPublishedCreations = async (req, res)=>{
    try {
        
        const creations = await sql`    
        SELECT * FROM creations WHERE publish = true ORDER BY 
        created_at DESC`;
        res.json({success:true, creations});
    } catch (error) {
        res.json({success:false, message: error.message});       
    }
}


export const toggleLikeCreations = async (req, res) => {
    try {
        const { userId } = req.auth();
        const { id } = req.body; //image id

        const [creation] = await sql`SELECT * FROM creations WHERE id = ${id}`;

        if (!creation) {
            return res.json({ success: false, message: "Creation not found" });
        }

        const currentLikes = creation.likes || []; //If the row has no likes → use empty array [].
        const userIdStr = userId.toString();

        let updatedLikes;
        let message;

        if (currentLikes.includes(userIdStr)) {
            updatedLikes = currentLikes.filter((u) => u !== userIdStr);
            message = "Creation unliked";
        } else {
            updatedLikes = [...currentLikes, userIdStr];
            message = "Creation liked";
        }

        await sql`
            UPDATE creations 
            SET likes = ${updatedLikes} 
            WHERE id = ${id}
        `;

        return res.json({ success: true, message });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}
