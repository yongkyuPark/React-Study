import React from "react";
import { Container, Grid, Typography, TextField, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { signin, socialLogin } from "./service/ApiService";

function Login() {
  // 일반 로그인 시 실행되는 함수
  const handleSubmit = (event) => {
    event.preventDefault(); // 기본 폼 제출 동작(페이지 새로고침) 방지

    const data = new FormData(event.target); // 폼 데이터 객체 생성
    const username = data.get("username");
    const password = data.get("password");

    // 로그인 API 호출
    signin({ username: username, password: password });
  };

  // 소셜 로그인 버튼 클릭 시 실행되는 함수
  const handleSocialLogin = (provider) => {
    socialLogin(provider); // 전달된 provider(Google, Kakao 등)로 소셜 로그인 실행
  };

  return (
    <Container component="main" maxWidth="xs" style={{ marginTop: "8%" }}>
      {/* 상단 제목 */}
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography component="h1" variant="h5">
            로그인
          </Typography>
        </Grid>
      </Grid>

      {/* 로그인 폼 */}
      <form noValidate onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {/* 사용자명 입력 필드 */}
            <TextField
              variant="outlined"
              required
              fullWidth
              id="username"
              label="아이디"
              name="username"
              autoComplete="username"
            />
          </Grid>
        </Grid>
        <Grid item xs={12}>
          {/* 비밀번호 입력 필드 */}
          <TextField
            variant="outlined"
            required
            fullWidth
            name="password"
            label="패스워드"
            type="password" // 입력값 숨김 처리
            id="password"
            autoComplete="current-password"
          />
        </Grid>
        <Grid item xs={12}>
          {/* 일반 로그인 버튼 */}
          <Button type="submit" fullWidth variant="contained" color="primary">
            로그인
          </Button>
        </Grid>

        {/* 소셜 로그인 버튼들 */}
        <Grid item xs={12}>
          {/* Google 로그인 버튼 */}
          <Button
            onClick={() => handleSocialLogin("google")}
            fullWidth
            variant="contained"
            style={{ backgroundColor: "#000" }} // 검정 배경
          >
            구글로 로그인하기
          </Button>
        </Grid>
        <Grid item xs={12}>
          {/* Naver 로그인 버튼 */}
          <Button
            onClick={() => handleSocialLogin("naver")}
            fullWidth
            variant="contained"
            style={{ backgroundColor: "#000" }} // 검정 배경
          >
            네이버로 로그인하기
          </Button>
        </Grid>
        <Grid item xs={12}>
          {/* Kakao 로그인 버튼 */}
          <Button
            onClick={() => handleSocialLogin("kakao")}
            fullWidth
            variant="contained"
            style={{ backgroundColor: "#000" }} // 검정 배경
          >
            카카오로 로그인하기
          </Button>
        </Grid>
        <Grid item xs={12}>
          {/* Github 로그인 버튼 */}
          <Button
            onClick={() => handleSocialLogin("github")}
            fullWidth
            variant="contained"
            style={{ backgroundColor: "#000" }} // 검정 배경
          >
            깃허브로 로그인하기
          </Button>
        </Grid>
        {/* 회원가입 링크 */}
        <Grid item xs={12}>
          <Link to="/signup" variant="body2">
            계정이 없습니까? 여기서 가입 하세요.
          </Link>
        </Grid>
      </form>
    </Container>
  );
}

export default Login;
