<template>
  <v-app-bar>
    <v-container>
      <v-row>
        <!-- justify-start : 왼쪽 기준 정렬 -->
        <v-col class="d-flex justify-start">
          <div v-if="userRole === 'ADMIN'">
            <v-btn>회원가입</v-btn>
            <v-btn>상품관리</v-btn>
            <v-btn>실시간 주문 건수</v-btn>
          </div>
        </v-col>

        <v-col class="text-center">
            <v-btn to:="'/'">java shop</v-btn>
        </v-col>

        <v-col class="d-flex justify-start">
            <v-btn>장바구니</v-btn>
            <v-btn>상품목록</v-btn>

            <v-btn v-if="!isLogined" :to="'/member/create'">회원가입</v-btn>
            <v-btn v-if="!isLogined" :to="'/member/login'">로그인</v-btn>
            <v-btn v-if="isLogined" @click="doLogout()">로그아웃</v-btn>
        </v-col>
      </v-row>
    </v-container>
  </v-app-bar>
</template>
<script>
export default{
  data() {
    return {
      userRole : null,
      isLogined : false,
    }
  },
  created(){
    const accessToken = localStorage.getItem("accessToken");
    if(accessToken) {
      this.isLogined = true;
    }
  },

  methods: {
    doLogout() {
      localStorage.clear();
      window.location.reload(); // 페이지 새로고침, 로그아웃 했을 때 refreshToken이 남아있으면 안되므로 서버에 삭제요청 (redis 삭제)
      // this.isLogined = false;
      // this.$router.push("/");
    }
  }
}

</script>