

class npc {
    id;
    name;

    constructor(id, name, region, type, level, employees){
        this.id = id
        this.name = name
    }

    getID(){
        return this.id
    }

    getName(){
        return this.name
    }

    setID(id){
        this.id = id
    }

    setName(name){
        this.name = name
    }
}

const birth = async (req, res) => {
    const health = 0.75
    const wars = 0
    const peacePeriod = 0
    const development = 0
    const infrastructureLevel = 0
    const warPeriod = 0
    const atWar = false
    const remainder = 0.5

    const birthRate = Math.abs(1 + health + ((wars * peacePeriod) / 1000) + (infrastructureLevel * development))

    console.log(birthRate)

    const newNpcs = Math.floor(birthRate + remainder)
    res.status(200).send(`${newNpcs} new NPCs were born`)
}

module.exports =  {birth}