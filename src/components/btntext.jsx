const BtnText = (props) => {
  return (
    <>
      <span className="span1">
        <span className="inntertext">{props.text}</span>
        <img src={props.icon} alt={props.alt} />
      </span>
    </>
  );
};

export default BtnText;
