function User({user}){
    return(<div>
        <hr></hr>
<h2>{user.name}</h2>
<h3>{user.age}</h3>
<h3>{user.email}</h3>
    </div>)
}
export default User;