// Import necessary components from react-admin
import React from "react";
import {
  List,
  Datagrid,
  TextField,
  Edit,
  SimpleForm,
  EditButton,
  TextInput,
  Create,
  ImageField,
  ImageInput,
  useRedirect,
  useNotify,
} from "react-admin";
import { fetchUtils } from "react-admin";
import simpleRestProvider from "ra-data-simple-rest";

// DataProvider for Fake Store API
const apiUrl = "https://fakestoreapi.com";
const httpClient = (url, options = {}) => {
  if (!options.headers) {
    options.headers = new Headers({ Accept: "application/json" });
  }
  return fetchUtils.fetchJson(url, options);
};
const dataProvider = simpleRestProvider(apiUrl, httpClient);

// List component for User
export const listUser = (props) => (
  <List {...props}>
    <Datagrid>
      <TextField source="id" />
      <TextField source="username" label="Username" />
      <TextField source="phone" label="Phone Number" />
      <TextField source="password" label="Password" />
      <TextField source="email" />
      <EditButton />
    </Datagrid>
  </List>
);

// Edit component for User
export const editUser = (props) => (
  <Edit {...props}>
    <SimpleForm>
      <TextInput source="username" label="Username" />
      <TextInput source="password" label="Password" type="password" />
      <TextInput source="phone" label="Phone Number" />
      <TextInput source="email" label="Email" />
      <ImageInput source="image" label="Photo" accept="image/*">
        <ImageField source="src" title="title" />
      </ImageInput>
    </SimpleForm>
  </Edit>
);

// Create component for User
export const CreateUser = (props) => {
  const notify = useNotify();
  const redirect = useRedirect();

  const onSuccess = (data) => {
    notify(`User created successfully`);
    redirect("list", "users");
  };

  return (
    <Create {...props} mutationOptions={{ onSuccess }} redirect="list">
      <SimpleForm>
        <TextInput source="username" label="Username" />
        <TextInput source="password" label="Password" type="password" />
        <TextInput source="phone" label="Phone Number" />
        <TextInput source="email" label="Email" />
        <ImageInput source="image" label="Photo" accept="image/*">
          <ImageField source="src" title="Preview" />
        </ImageInput>
      </SimpleForm>
    </Create>
  );
};

// Export the dataProvider for use in the App
export { dataProvider };
