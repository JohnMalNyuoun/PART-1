const Button =({Handleclick, good, neutral, bad,}) => {
    return (
   <button OnClick={Handleclick}>
    {good} {neutral} {bad}
   </button>
 

    )
}
export default Button