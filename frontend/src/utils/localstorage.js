
export const setLocalStorage = (userData) => {
    return localStorage.setItem('user', userData);
  }
  export const getLocalStorage = () => {
      return localStorage.getItem('user')
  }
  export const removeLocalStorage = () => {
      return localStorage.removeItem('user');
  
  }
  