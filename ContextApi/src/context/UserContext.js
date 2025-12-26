import React from 'react';
const UserContext = React.createContext();

export default UserContext;

// We need the wrap the other component in the context so that they can use the context values.