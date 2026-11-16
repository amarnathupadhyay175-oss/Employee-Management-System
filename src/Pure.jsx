import Derived from "./Derived";

let count=1;
function Pure(){
    return(
        <div>
            <h1>
                Comeing new web hoasting old degine react js
            </h1>
            <Amar></Amar>
            <Derived/>
        </div>
    )
}
const Amar=()=>{
    count=count+1;
    return <h1>
        Amar {count}
    </h1>
}
export default Pure;