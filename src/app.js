import getData from "./lib/service.js"; 

const USER_ID = 1; 

const main = async () => {
    const result = await getData(USER_ID);

    if (result) {
        console.log(`--- Kullanıcı ID ${USER_ID} için Gelen Veri ---`);
        console.log(result);
    }
};

main();