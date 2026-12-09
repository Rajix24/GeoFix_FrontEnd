
// export default function userCurrentLocalisation() {
//     const name = navigator.geolocation.getCurrentPosition(
//         (position) => {
//             const postion = [
//                 position.coords.latitude,
//                 position.coords.longitude
//             ];
//             console.log("position=>",position.coords.latitude)
//             return postion; // Only returns from the callback!
//         }
//     );
//     console.log("name",name)
//     return name;
// }


export default async function userCurrentLocalisation() {
    try {
        if (typeof navigator === "undefined" || !navigator.geolocation) {
            return null;
        }

        const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
                resolve,
                reject
            );
        });

        const location = [
            position.coords.latitude,
            position.coords.longitude
        ];
        return location;

    } catch (error) {
        console.error("Geolocation error:", error?.message ?? error);
        return null;
    }
}
