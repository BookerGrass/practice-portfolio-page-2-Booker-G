import { useState } from "react";
function UserForm() {
    const [formData, setFormData] =
        useState(
            {
                userName: "",
                email: "",
                feedback: ""
            }
        );
    const handleChange = (event) => {
        let updatedData = {
            ...formData,
            [event.target.id]: event.target.value,
        };
        setFormData(updatedData);
    };
    return (
 <div className="FeedbackForm">
  <h1>User Form</h1>
  <form>
    <fieldset>
    <label>
      Name:
      <input
        type="text"
        id="userName"
        value={formData.userName}
        onChange={handleChange}
      />
    </label>
    <br />
    <label>
      Email:
      <input
        type="email"
        id="email"
        value={formData.email}
        onChange={handleChange}
      />
    </label>
<br/>
        <label htmlFor="feedback">Feedback: </label>
        <textarea
            id="feedback"
            name="feedback"
            placeholder="Enter your message here..."
            value={formData.feedback}
            onChange={handleChange}
        >
        </textarea>
        <p>
            {formData.feedback.length}/200 characters
        </p>
<br />
        <button type="submit" disabled={!formData.userName.length||
                                        !formData.email.length||
                                        !formData.feedback.length
        }>Submit</button>
        </fieldset>
  </form>
  <h2>Preview</h2>
  <p>Name: {formData.userName}</p>
  <p>Email: {formData.email}</p>
  <p>Feedback: {formData.feedback}</p>

 </div>
 );
}
export default UserForm;
