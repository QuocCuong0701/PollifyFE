import React, {useEffect, useState} from "react";
import Api from "../../services/api.ts";

const Poll: React.FC = () => {
  const [detail, setDetail] = useState<string>();

  useEffect(() => {
    Api.getDetail().then(response => {
      setDetail(response.data);
    });
  }, []);

  return (
    <>
      This is a poll
      <div>{detail}</div>
    </>
  );
};

export default React.memo(Poll);
