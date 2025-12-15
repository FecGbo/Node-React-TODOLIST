const userService = require('../services/user.service');

const getAlluser = async (req, res) => {
    try {
        const result = await userService.getAlluser();
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const result = await userService.getUserById(req.params.id);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(error.status || 500).json({ message: error.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        const incoming = req.body || {};

        // remove empty-string / null / undefined fields so they don't overwrite existing values
        // const incomingFiltered = Object.fromEntries(
        //     Object.entries(incoming).filter(([k, v]) => v !== '' && v != null)
        // );

        // Helper: remove empty strings, null and undefined from an object
        function filterEmptyFields(obj) {
            const result = {};
            for (const [key, value] of Object.entries(obj || {})) {
                if (value !== '' && value != null) {
                    result[key] = value;
                }
            }
            return result;
        }

        const incomingFiltered = filterEmptyFields(incoming);

        // support single file upload or files array
        const file = req.file || (Array.isArray(req.files) && req.files[0]) || null;
        const fileBuffer = file && file.buffer ? file.buffer : null;

        const updated = await userService.updateUser(id, incomingFiltered, fileBuffer);

        return res.status(200).json(updated);
    } catch (e) {
        return res.status(e.status || 500).json({ message: e.message });
    }
};

const deleteUser=async(req,res)=>{
    try {
        const result=await userService.deleteUser(req.params.id);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({message:err.message})
    }
}

module.exports = {
    getAlluser,
    getUserById,
    updateUser,
    deleteUser

};