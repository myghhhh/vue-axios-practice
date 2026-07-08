<template>
    <h3>数据请求测试</h3>
    <p>{{ chengpin }}</p>
</template>



<script>

// import axios from 'axios';
import querystring from 'querystring';

import api from '../api/index';


export default {
    data(){
        return{
            chengpin:{}
        }
    },
    mounted(){


        // // get请求方式
        // this.$axios({
        //     method:"get",
        //     url:"http://iwenwiki.com/api/blueberrypai/getChengpinlist.php",
        // }).then(res => {
        //     this.chengpin = res.data.chengpinDetails[0]
        // })

        // // post请求方式
        // this.$axios({
        //     method:"post",
        //     url:"http://iwenwiki.com/api/blueberrypai/getChengpinlist.php",
        //     data:querystring.stringify({
        //         user_id:"iwen@qq.com",
        //         password:"iwen123",
        //         verification_code:"crfvw"
        //     })
        // }).then(res => {
        //     console.log(res.data);
        // })

        // // get快捷请求
        // axios.get("http://iwenwiki.com/api/blueberrypai/getChengpinlist.php").then(res => {
        //         console.log(res.data);
        //     }
        // )

        // axios.post("http://iwenwiki.com/api/blueberrypai/getChengpinlist.php", querystring.stringify({
        //         user_id:"iwen@qq.com",
        //         password:"iwen123",
        //         verification_code:"crfvw"
        //     })).then(res => {
        //         console.log(res.data);
        //     }
        // )

        // 运用封装的网络请求
        api.getChengpin().then(res => {
            console.log(res.data);
            this.chengpin = res.data
        }).catch(err => {
            console.log("请求失败",err)
        })


        // // 跨域解决
        // axios.get("/api/FingerUnion/list.php")
        //     .then(res => {
        //         console.log(res.data);
        //         this.chengpin = res.data
        //     })


    }
}



</script>

<style scoped></style>
