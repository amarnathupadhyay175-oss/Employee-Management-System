const guest=0
function Enter(){
    return(
        <div>
            <h1>Hard Component in react js 2026</h1>
            
            <Cup guest={1}/>
            <Cup guest={2}/>
            <Cup guest={3}/>
        </div>
    )
}
const Cup=({guest})=>{
    guest=guest+1;
    <h1>
        We have{guest}guest and we have  to make {guest} cup of tea
    </h1>

}
export default Enter