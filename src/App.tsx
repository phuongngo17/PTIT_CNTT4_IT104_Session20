import React from 'react'
import InputLenght from './components/PTIT_CNTT4_IT104_SESSION20_EXERCISE01/InputLenght'
import UserProfile from './components/PTIT_CNTT4_IT104_SESSION20_EXERCISE02/UserProfile'
import Welcome from './components/PTIT_CNTT4_IT104_SESSION20_EXERCISE03/Welcome'
import PageTitle from './components/PTIT_CNTT4_IT104_SESSION20_EXERCISE04/PageTitle'
import Timer from './components/PTIT_CNTT4_IT104_SESSION20_EXERCISE05/Timer'
import Modal from './components/PTIT_CNTT4_IT104_SESSION20_EXERCISE06/Modal'
import Counter from './components/PTIT_CNTT4_IT104_SESSION20_EXERCISE07/Counter'
import UserForm from './components/PTIT_CNTT4_IT104_SESSION20_EXERCISE08/UserForm'
import Search from './components/PTIT_CNTT4_IT104_SESSION20_EXERCISE09/Search'
export default function App() {
  return (
    <div>
      <InputLenght></InputLenght>
      <hr />
      <UserProfile></UserProfile>
      <hr />
      <Welcome></Welcome>
      <hr />
      <PageTitle></PageTitle>
      <hr />
      <Timer></Timer>
      <hr />
      <Modal></Modal>
      <hr />
      <Counter></Counter>
      <hr />
      <UserForm></UserForm>
      <hr />
      <Search></Search>
    </div>
  )
}
