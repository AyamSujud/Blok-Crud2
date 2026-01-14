
export const createUser = (req, res) =>{
    const {name, email} = req.body;
    res.status(201).json({
        id: 2,
        name,
        email
    })
}

export const getALLuser = (req, res) =>{
    res.status(200).json({
        id: 1,
        name: "regis",
        email: "regis@gmail.com"
    });
}

