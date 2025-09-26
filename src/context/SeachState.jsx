  import React, {  useState } from 'react'
 import SearchContext from './SearchContext';

export const SearchState = ({ children }) => {
  const [searchText, setSearchText] = useState("");
  return (
    <SearchContext.Provider value={{ searchText, setSearchText }}>
      {children}
    </SearchContext.Provider>
  );
};
export default SearchState;