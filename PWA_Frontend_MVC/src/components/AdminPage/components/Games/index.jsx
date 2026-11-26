import { Container, Row, Col } from "reactstrap";
import Table from "../../../Table";
import { useForm } from "react-hook-form";
import styles from "./styles.module.scss";
import { useGetData } from "../../../../hooks/useGetData";
import { usePostData } from "../../../../hooks/usePostData";
import { getGames, createGames } from "../../../../services/api/games";
import { TabContext } from "../../contexts";

const Games = () => {
  const { register, handleSubmit } = useForm();
  const { isError, isLoading, data } = useGetData("games", 0, 0);
  const { isLoading: isLoadingPost, addData } = usePostData("games");
  const { setTab } = useContext(TabContext);

  useEffect(() => {
    setTab(data.data.length);
  }, [data, setTab]);

  if (isLoading) {
    return <div>Is Loading</div>;
  }

  if (isError) {
    return <div>UPPSSSS</div>;
  }

  

  return (
    <Container>
      <Row>
        <Col className={styles.column}>
          <h3>Create Game</h3>
          {isLoadingPost ? (
            <div> is Loading </div>
          ) : (
            <div className={styles.container}>
              <form
                className={styles.form}
                onSubmit={handleSubmit(addData)}
              ></form>
            </div>
          )}
        </Col>
        <Col>
          <Table
            columns={["date", "name", "image", "team.visitor", "team.home"]}
            rows={data}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default Games;
