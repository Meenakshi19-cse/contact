import React from 'react';

class ContactApp extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      contacts: [{name:'Meenakshi',phone:95206549520},{name:'Anitha',phone:95236482520}],
      newContact: {
        name: '',
        phone: ''
      },
      searchTerm: '',
      filteredContacts: [{name:'Meenakshi',phone:95206549520},{name:'Anitha',phone:95236482520}]
    };
  }

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      newContact: {
        ...this.state.newContact,
        [name]: value
      }
    });
  }

  addContact = () => {
    const { name, phone } = this.state.newContact;
    if (name && phone) {
      const newContacts = [...this.state.contacts, { name, phone }];
      this.setState({
        contacts: newContacts,
        filteredContacts: newContacts,
        newContact: { name: '', phone: '' }
      });
    }
  }

  handleSearch = (e) => {
    const searchTerm = e.target.value;
    const filteredContacts = this.state.contacts.filter(contact =>
      contact.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    this.setState({
      searchTerm,
      filteredContacts
    });
  }

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>Contact Book</h1>

        <div style={{ marginBottom: '20px' }}>
          <h2>Add New Contact</h2>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={this.state.newContact.name}
            onChange={this.handleInputChange}
            style={{ marginRight: '10px', padding: '5px' }}
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={this.state.newContact.phone}
            onChange={this.handleInputChange}
            style={{ marginRight: '10px', padding: '5px' }}
          />
          <button onClick={this.addContact} style={{ padding: '5px 10px' }}>Add Contact</button>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h2>Search Contacts</h2>
          <input
            type="text"
            placeholder="Search by name"
            value={this.state.searchTerm}
            onChange={this.handleSearch}
            style={{ padding: '5px', width: '200px' }}
          />
        </div>

        <div>
          <h2>Contact List</h2>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {this.state.filteredContacts.map((contact, index) => (
              <li key={index} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
                <strong>{contact.name}</strong>: {contact.phone}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
}

export default ContactApp;
