async function main(){
    try{
        const res = await navigator.getBattery()
        console.log(res)
    }
    catch (err){
        console.log('Something is wrong...'. err.message)
    }
}
main()