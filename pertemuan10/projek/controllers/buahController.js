import {data} from "../models/data.js"
import { responSukses, responError } from "../response/payload.js"

// controller itu butuh req dan res
const getData = (req, res) => {
        return responSukses(res, 200, "success", "Data Buah", data)
    };

    const apalah = (req, res) => {
        return res.json({message: "Kelas web"})
    }


export {
    getData, apalah
}
