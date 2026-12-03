import { useContext, useEffect } from "react";
import { Container, Row, Col } from "reactstrap";
import { useForm } from "react-hook-form";
import Table from "../../../Table";
import styles from "../../styles.module.scss";
import { useGetData } from "../../hooks/useGetData";
import { usePostData } from "../../hooks/usePostData";
import { getGames, createGame } from "../../../../services/api/games";
import { TabContext } from "../../contexts";

const Games = () => {
  const { register, handleSubmit, reset } = useForm();
  const { isError, isLoading, data, load } = useGetData(getGames, 0, 0);
  const { isLoading: isLoadingPost, addData } = usePostData((game) =>
    createGame(game).then((response) => {
      if (response.ok) {
        reset();
        load();
      }
      return response;
    })
  );
  const { setGamesCount } = useContext(TabContext);

  useEffect(() => {
    setGamesCount(data.data.length);
  }, [data, setGamesCount]);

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
            <form className={styles.form} onSubmit={handleSubmit(addData)}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">
                  Name:
                </label>
                <input
                  id="name"
                  type="text"
                  required="required"
                  {...register("name")}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="date">
                  Date:
                </label>
                <input
                  id="date"
                  data-testid="date"
                  placeholder="date"
                  type="date"
                  required="required"
                  {...register("date")}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="image">
                  Image:
                </label>
                <input
                  id="image"
                  type="text"
                  required="required"
                  {...register("image")}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="teamHome">
                  Home Team:
                </label>
                <input
                  id="teamHome"
                  type="text"
                  required="required"
                  {...register("team.home")}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="teamVisitor">
                  Visitor Team:
                </label>
                <input
                  id="teamVisitor"
                  type="text"
                  {...register("team.visitor")}
                />
              </div>

              <Row>
                <input
                  data-testid="submitButton"
                  className="submit"
                  type="submit"
                  value="Criar Jogo"
                />
              </Row>
            </form>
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
