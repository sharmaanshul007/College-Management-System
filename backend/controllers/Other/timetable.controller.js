const Timetable = require("../../models/Other/timetable.model");

const getTimetable = async (req, res) => {
    try {
        let timetable = await Timetable.find({});
        if (timetable) {
            res.json(timetable);
        } else {
            res.status(404).json({ success: false, message: "Timetable Not Found" });
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

const addTimetable = async (req, res) => {
    let {  category, name} = req.body;
    console.log(req.file.filename);
    try {
            await Timetable.create({
                category, link: req.file.filename, name: name
            });
            const data = {
                success: true,
                message: "Timetable Added!",
            };
            res.json(data);
        
    } catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

const deleteTimetable = async (req, res) => {
    try {
        let timetable = await Timetable.findByIdAndDelete(req.params.id);
        if (!timetable) {
            return res
                .status(400)
                .json({ success: false, message: "No Timetable Exists!" });
        }
        const data = {
            success: true,
            message: "Timetable Deleted!",
        };
        res.json(data);
    } catch (error) {
        console.error(error.message);
        console.log(error)
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

module.exports = { getTimetable, addTimetable, deleteTimetable }