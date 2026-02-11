import './style.css';
function Style() {

  const img = {
    width: "150px",
    height: "150px",
    borderRadius: "30%",
    marginLeft: "30px",

  }

  const hr ={
    border:"1px solid black",
     margin:"10px 0"
  }
  return (
    <>
      <div className="header">
        <h1 >CSS Styling Challenge</h1>
        <div className="sub-title">Create a Profile Card to Match This Design!</div>
      </div>
      <div className="profile-card">
        <div className="profile-img">
          <img className="profile-img" src="https://randomuser.me/api/portraits/men/75.jpg" alt="Profile" />
        </div>
        <div className="profile-info">
          <h2>Willams Jack</h2>
          <p style={{ marginLeft: "0px", fontWeight: "bold" }}>Web Developer</p>
          <p>HTML,CSS,React</p>
          <button className="follow-btn">+ Follow</button>
        </div>
      </div>

      <div class="tasks">

        <div class="task task1">
          <h3>Task 1: Inline Styling</h3>
          <hr Style={hr} />
          <img style={img} src="https://www.shutterstock.com/image-vector/notebook-computer-icon-logo-symbol-260nw-1517977766.jpg" alt="" />
          <p>- Use Style attribute in JSX</p>
          <p>- Directly in the code</p>
        </div>

        <div class="task task2">
          <h3>Task 2: Object Styles</h3>
            <hr Style={hr} />
          <img style={img} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqoCKaUr4Y66j-sZSDh3ZEybGn0bydcTG5hZbX8CKodnPsSD78t_xntxc&s" alt="" />
          <p>- Create a Styles Object</p>
          <p>- Reuse in Multiple Elements</p>
        </div>

        <div class="task task3">
          <h3>Task 3: External CSS</h3>
            <hr Style={hr} />
          <img  style={img} src="data:image/png;base64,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" alt="" />
          <p>- Use a CSS file</p>
          <p>- Add Hover Effects</p>
        </div>

      </div>
    
      <div className="bonus">
         <h3 style={{ fontWeight: "bold",textAlign: "left", marginTop:"0px",padding:"5px"}}>⭐⭐Bonus Challenge : </h3>
         <p>- Change bg color on hover</p>
         <hr />
         <p>- Rounded button style</p>
      </div>

    </>
  )

}
export default Style;