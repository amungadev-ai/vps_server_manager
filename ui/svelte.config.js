import adapter from '@sveltejs/adapter-static';
export default {kit:{adapter:adapter({pages:'build',assets:'build',fallback:'index.html',strict:true}),router:{type:'hash'},alias:{$lib:'src/lib'}}};
