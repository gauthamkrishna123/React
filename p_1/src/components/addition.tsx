function Addition(){
    function add(){
        let input1 = document.getElementById("input1") as HTMLInputElement
        let input2 = document.getElementById("input2") as HTMLInputElement
        let res = parseInt(input1.value)+parseInt(input2.value)
        document.getElementById("result")!.innerText = res.toString()
    }
    return(
        <div>
            num1:<input type="text" name="" id="input1"/>
           num2:<input type="text" name="" id="input2"/><br />
           <button onClick={add}>add</button><br/>
          result:<p id="result"></p>
        </div>
    )
}
export default Addition