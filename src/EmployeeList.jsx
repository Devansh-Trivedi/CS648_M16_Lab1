import React from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

import EmployeeFilter from './EmployeeFilter.jsx';
import EmployeeAdd from './EmployeeAdd.jsx';

function EmployeeTable(props) {
  const employeeRows = props.employees.map((employee) => (
    <EmployeeRow
      key={employee._id}
      employee={employee}
      deleteEmployee={props.deleteEmployee}
    />
  ));

  return (
    <table className="table table-bordered table-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Extension</th>
          <th>Email</th>
          <th>Title</th>
          <th>Date Hired</th>
          <th>Currently Employed?</th>
          <th>Delete</th>
        </tr>
      </thead>

      <tbody>{employeeRows}</tbody>
    </table>
  );
}

class EmployeeRow extends React.Component {
  constructor() {
    super();

    this.state = {
      modalVisible: false,
    };

    this.toggleModal = this.toggleModal.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
  }

  toggleModal() {
    this.setState({
      modalVisible: !this.state.modalVisible,
    });
  }

  handleDelete() {
    this.props.deleteEmployee(this.props.employee._id);

    this.setState({
      modalVisible: false,
    });
  }

  render() {
    const employee = this.props.employee;

    return (
      <tr>
        <td>{employee._id}</td>
        <td>{employee.name}</td>
        <td>{employee.extension}</td>
        <td>{employee.email}</td>
        <td>{employee.title}</td>
        <td>{employee.dateHired.toDateString()}</td>
        <td>{employee.currentlyEmployed ? 'Yes' : 'No'}</td>

        <td>
          <Button variant="danger" size="sm" onClick={this.toggleModal}>
            X
          </Button>

          <Modal show={this.state.modalVisible} onHide={this.toggleModal}>
            <Modal.Header closeButton>
              <Modal.Title>Delete Employee?</Modal.Title>
            </Modal.Header>

            <Modal.Body>
              Are you sure you want to delete this employee?
            </Modal.Body>

            <Modal.Footer>
              <Button variant="danger" onClick={this.toggleModal}>
                Cancel
              </Button>

              <Button variant="success" onClick={this.handleDelete}>
                Yes
              </Button>
            </Modal.Footer>
          </Modal>
        </td>
      </tr>
    );
  }
}

export default class EmployeeList extends React.Component {
  constructor() {
    super();

    this.state = {
      employees: [],
    };

    this.createEmployee = this.createEmployee.bind(this);
    this.deleteEmployee = this.deleteEmployee.bind(this);
  }

  componentDidMount() {
    this.loadData();
  }

  loadData() {
    fetch('/api/employees')
      .then((response) => response.json())
      .then((data) => {
        data.employees.forEach((employee) => {
          employee.dateHired = new Date(employee.dateHired);
        });

        this.setState({
          employees: data.employees,
        });
      })
      .catch((err) => console.log(err));
  }

  createEmployee(employee) {
    fetch('/api/employees', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(employee),
    })
      .then((response) => response.json())
      .then(() => this.loadData())
      .catch((err) => console.log(err));
  }

  deleteEmployee(id) {
    fetch(`/api/employees/${id}`, {
      method: 'DELETE',
    })
      .then((response) => response.json())
      .then(() => this.loadData())
      .catch((err) => console.log(err));
  }

  render() {
    return (
      <div className="container mt-4">
        <h1>
          Employee Management Application{' '}
          <span className="badge bg-secondary">
            {this.state.employees.length}
          </span>
        </h1>

        <EmployeeFilter />

        <EmployeeTable
          employees={this.state.employees}
          deleteEmployee={this.deleteEmployee}
        />

        <EmployeeAdd createEmployee={this.createEmployee} />
      </div>
    );
  }
}
