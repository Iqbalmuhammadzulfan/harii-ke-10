type ProfileCard={
    nama : string;
    alamat : string;
    hobi : string;
}

const ProfileCard =()=>{
    const nama = "Iqbal Muhammad Zulfan";
    const alamat = "Banyuresmi";
    const hobi = "Main Bola";

    return (
    <div className='card'>
        <p>Nama :{nama} </p>
        <p>Alamat :{alamat} </p>
        <p>Hobi :{hobi} </p>
    </div>
    )}
    
    export default ProfileCard