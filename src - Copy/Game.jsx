import Cool from "./Cool"

function Game({user}){
    const collName=['Nit','Iit','Du','Git']
    return(
        <div>
            <h1>{user.name}</h1>
            <h2>{user.contect}</h2>
            <h3>{user.villge}</h3>
            <h4>{user.distric}</h4>
            <Cool apna={collName}/>
            {collName}
        </div>
    )
}
export default Game