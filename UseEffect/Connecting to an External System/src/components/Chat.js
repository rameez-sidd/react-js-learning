
export function createConnection(serverURL, roomID){
    return {
        connect(){
            console.log(`Connecting to ${roomID} at ${serverURL}`);
        },
        disconnect(){
            console.log(`Disconnecting from ${roomID} at ${serverURL}`);
        }
    }
}