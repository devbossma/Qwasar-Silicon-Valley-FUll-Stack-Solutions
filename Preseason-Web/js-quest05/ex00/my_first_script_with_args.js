const args = process.argv;

const receivedArgs = args.slice(2);


receivedArgs.forEach(arg => {
    console.log(arg);
});
