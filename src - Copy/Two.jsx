function Two(){
    const collgeData={
        name:"IIT Delhi",
        city:"Delhi",
        website:"www.IIt.com",
        student:[{
            name:"amar panday",
            age:'29',
            
        },
     name:"amar panday",
            age:'29',,
         name:"amar panday",
            age:'29',]
    },
    {
        name:"NII Up",
        city:"up",
         website:"www.Nit.com"
    },
    {
        name:"IIM",
        city:"Mp",
          website:"www.IIM.com"
    }

    
    return(
        <div>
            <h1>
                Nested Loop in React
                {
                    collgeData.map((collge,index)=>{
                        <div key={index}>
                            <h1>name:{collge.name}</h1>

                        </div>
                    })
                }
            </h1>
        </div>
    )
}
export default Two