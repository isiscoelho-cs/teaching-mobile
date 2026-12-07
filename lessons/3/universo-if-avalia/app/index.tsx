import { useMemo, useRef, useState } from "react";
import { router } from "expo-router";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

type Categoria = "Prova" | "Trabalho" | "Projeto";
type Periodo = "1º bimestre" | "2º bimestre";
type Situacao = "Planejada" | "Em andamento" | "Concluída";
type Tela = "lista" | "detalhe" | "formulario" | "painel";
type Avaliacao = { id: string; titulo: string; descricao: string; categoria: Categoria; periodo: Periodo; situacao: Situacao; criterio: string };

const INICIAIS: Avaliacao[] = [
 {id:"av-001",titulo:"Fundamentos de programação",descricao:"Atividade simulada sobre lógica, variáveis e estruturas condicionais.",categoria:"Prova",periodo:"1º bimestre",situacao:"Concluída",criterio:"Compreensão (40%), resolução (40%) e clareza (20%)."},
 {id:"av-002",titulo:"Protótipo de interface",descricao:"Construção de protótipo navegável com foco em usabilidade e acessibilidade.",categoria:"Projeto",periodo:"2º bimestre",situacao:"Em andamento",criterio:"Organização (30%), interação (30%), acessibilidade (25%) e apresentação (15%)."},
 {id:"av-003",titulo:"Pesquisa sobre tecnologia",descricao:"Texto curto com fontes identificadas e síntese das ideias principais.",categoria:"Trabalho",periodo:"1º bimestre",situacao:"Planejada",criterio:"Fontes (30%), análise (40%) e comunicação (30%)."}
];
const CATEGORIAS: Categoria[] = ["Prova","Trabalho","Projeto"];
const PERIODOS: Periodo[] = ["1º bimestre","2º bimestre"];

function Botao({label,onPress,secundario=false,disabled=false}:{label:string;onPress:()=>void;secundario?:boolean;disabled?:boolean}) {
 return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{disabled}} disabled={disabled} onPress={onPress} style={({pressed})=>[s.botao,secundario&&s.botaoSecundario,pressed&&s.pressionado,disabled&&s.desabilitado]}><Text style={[s.textoBotao,secundario&&s.textoBotaoSecundario]}>{label}</Text></Pressable>;
}
function Rotulo({children}:{children:string}) { return <Text style={s.rotulo}>{children}</Text>; }

export default function App() {
 const [avaliacoes,setAvaliacoes]=useState<Avaliacao[]>(INICIAIS);
 const [pilha,setPilha]=useState<Tela[]>(["lista"]);
 const [idSelecionado,setIdSelecionado]=useState<string|null>(null);
 const [busca,setBusca]=useState("");
 const [categoriaFiltro,setCategoriaFiltro]=useState<Categoria|"Todas">("Todas");
 const [periodoFiltro,setPeriodoFiltro]=useState<Periodo|"Todos">("Todos");
 const [titulo,setTitulo]=useState("");
 const [descricao,setDescricao]=useState("");
 const [categoria,setCategoria]=useState<Categoria>("Trabalho");
 const [periodo,setPeriodo]=useState<Periodo>("1º bimestre");
 const [erro,setErro]=useState("");
 const [salvando,setSalvando]=useState(false);
 const salvandoRef=useRef(false);
 const tela=pilha[pilha.length-1];
 const selecionada=avaliacoes.find(a=>a.id===idSelecionado);
 const visiveis=useMemo(()=>{
  const termo=busca.trim().toLocaleLowerCase("pt-BR");
  return avaliacoes.filter(a=>(!termo||a.titulo.toLocaleLowerCase("pt-BR").includes(termo)||a.descricao.toLocaleLowerCase("pt-BR").includes(termo))&&(categoriaFiltro==="Todas"||a.categoria===categoriaFiltro)&&(periodoFiltro==="Todos"||a.periodo===periodoFiltro));
 },[avaliacoes,busca,categoriaFiltro,periodoFiltro]);
 const resumo=useMemo(()=>{
  const total=visiveis.length, concluidas=visiveis.filter(a=>a.situacao==="Concluída").length;
  return {total,concluidas,andamento:visiveis.filter(a=>a.situacao==="Em andamento").length,planejadas:visiveis.filter(a=>a.situacao==="Planejada").length,percentual:total?Math.round(concluidas/total*100):0};
 },[visiveis]);
 const navegar=(destino:Tela)=>setPilha(atual=>[...atual,destino]);
 const voltar=()=>{setPilha(atual=>atual.length>1?atual.slice(0,-1):["lista"]);setErro("");};
 const abrir=(id:string)=>{setIdSelecionado(id);navegar("detalhe");};
 const novo=()=>{setTitulo("");setDescricao("");setCategoria("Trabalho");setPeriodo("1º bimestre");setErro("");navegar("formulario");};
 function salvar(){
  if(salvandoRef.current)return;
  const t=titulo.trim(),d=descricao.trim();
  if(t.length<3){setErro("O título precisa ter pelo menos 3 caracteres.");return;}
  if(d.length<10){setErro("A descrição precisa ter pelo menos 10 caracteres.");return;}
  salvandoRef.current=true;
  setSalvando(true);
  const item:Avaliacao={id:`av-${Date.now()}-${avaliacoes.length}`,titulo:t,descricao:d,categoria,periodo,situacao:"Planejada",criterio:"Critérios ainda precisam ser definidos pelo docente antes da aplicação."};
  setAvaliacoes(atual=>[item,...atual]);setIdSelecionado(item.id);setPilha(atual=>[...atual.slice(0,-1),"detalhe"]);setErro("");salvandoRef.current=false;setSalvando(false);
 }
 const opcoes=(items:readonly string[],value:string,change:(v:any)=>void)=><View style={s.opcoes}>{items.map(item=><Pressable key={item} accessibilityRole="button" accessibilityState={{selected:value===item}} onPress={()=>change(item)} style={({pressed})=>[s.chip,value===item&&s.chipAtivo,pressed&&s.pressionado]}><Text style={[s.textoChip,value===item&&s.textoChipAtivo]}>{item}</Text></Pressable>)}</View>;
 function filtros(){return <View style={s.filtros}>
  <Rotulo>Buscar avaliação</Rotulo><TextInput accessibilityLabel="Buscar por título ou descrição" value={busca} onChangeText={setBusca} placeholder="Digite uma palavra-chave" placeholderTextColor="#64748B" style={s.campo}/>
  <Rotulo>Categoria</Rotulo>{opcoes(["Todas",...CATEGORIAS],categoriaFiltro,setCategoriaFiltro)}
  <Rotulo>Período</Rotulo>{opcoes(["Todos",...PERIODOS],periodoFiltro,setPeriodoFiltro)}
  <Botao label="Limpar filtros" secundario onPress={()=>{setBusca("");setCategoriaFiltro("Todas");setPeriodoFiltro("Todos");}}/>
 </View>;}
 function lista(){return <>
  <Text style={s.intro}>Organize atividades, consulte critérios e acompanhe as etapas de avaliação.</Text>
  <View style={s.acoes}><View style={s.flex}><Botao label="Nova avaliação" onPress={novo}/></View><View style={s.flex}><Botao label="Ver painel" secundario onPress={()=>navegar("painel")}/></View></View>
  <Botao label="Ações de apoio · Aula 06" secundario onPress={()=>router.push("/acoes")}/>
  <Botao label="Dados em movimento · Aula 07" secundario onPress={()=>router.push("/dados")}/>
  {filtros()}
  <Text accessibilityLiveRegion="polite" style={s.contagem}>{visiveis.length} avaliação(ões) encontradas</Text>
  {visiveis.length===0?<View style={s.vazio}><Text style={s.tituloCartao}>Nenhum resultado</Text><Text style={s.texto}>Altere os filtros ou limpe a busca.</Text></View>:visiveis.map(a=><Pressable key={a.id} accessibilityRole="button" accessibilityLabel={`${a.titulo}. ${a.categoria}. ${a.situacao}`} accessibilityHint="Abre detalhes e critérios" onPress={()=>abrir(a.id)} style={({pressed})=>[s.cartao,pressed&&s.pressionado]}><View style={s.linha}><Text style={s.categoria}>{a.categoria.toUpperCase()}</Text><Text style={s.status}>{a.situacao}</Text></View><Text style={s.tituloCartao}>{a.titulo}</Text><Text style={s.texto}>{a.periodo}</Text><Text style={s.link}>Ver detalhes e critérios →</Text></Pressable>)}
 </>;}
 function detalhe(){if(!selecionada)return <View style={s.vazio}><Text style={s.tituloCartao}>Avaliação não encontrada</Text><Botao label="Voltar à lista" onPress={voltar}/></View>;return <View style={s.cartaoDetalhe}><Text style={s.categoria}>{selecionada.categoria.toUpperCase()}</Text><Text style={s.tituloDetalhe}>{selecionada.titulo}</Text><Rotulo>Descrição</Rotulo><Text style={s.texto}>{selecionada.descricao}</Text><Rotulo>Período</Rotulo><Text style={s.texto}>{selecionada.periodo}</Text><Rotulo>Situação</Rotulo><Text style={s.texto}>{selecionada.situacao}</Text><Rotulo>Critérios de avaliação</Rotulo><Text style={s.texto}>{selecionada.criterio}</Text><Botao label="Voltar" secundario onPress={voltar}/></View>;}
 function formulario(){return <View style={s.cartaoDetalhe}>
  <Text style={s.intro}>Preencha os campos para incluir uma atividade simulada.</Text>
  <Rotulo>Título (mínimo 3 caracteres)</Rotulo><TextInput accessibilityLabel="Título da avaliação" value={titulo} onChangeText={v=>{setTitulo(v);setErro("");}} placeholder="Ex.: Seminário de tecnologia" placeholderTextColor="#64748B" style={s.campo} maxLength={90}/>
  <Rotulo>Descrição (mínimo 10 caracteres)</Rotulo><TextInput accessibilityLabel="Descrição da avaliação" value={descricao} onChangeText={v=>{setDescricao(v);setErro("");}} placeholder="Descreva objetivo e orientações..." placeholderTextColor="#64748B" style={[s.campo,s.multilinha]} multiline textAlignVertical="top" maxLength={500}/>
  <Rotulo>Categoria</Rotulo>{opcoes(CATEGORIAS,categoria,setCategoria)}
  <Rotulo>Período</Rotulo>{opcoes(PERIODOS,periodo,setPeriodo)}
  {erro?<Text accessibilityRole="alert" style={s.erro}>{erro}</Text>:null}
  <Botao label={salvando?"Salvando...":"Salvar avaliação"} onPress={salvar} disabled={salvando}/>
  <Botao label="Cancelar" secundario onPress={voltar}/>
 </View>;}
 function painel(){
  const barras=[{nome:"Concluídas",valor:resumo.concluidas},{nome:"Em andamento",valor:resumo.andamento},{nome:"Planejadas",valor:resumo.planejadas}];
  return <View style={s.cartaoDetalhe}><Text style={s.intro}>Indicadores calculados a partir das avaliações que correspondem aos filtros atuais.</Text>
   <View style={s.acoes}><View style={s.resumo}><Text style={s.numero}>{resumo.total}</Text><Text style={s.texto}>Total</Text></View><View style={s.resumo}><Text style={s.numero}>{resumo.percentual}%</Text><Text style={s.texto}>Concluídas</Text></View></View>
   <Rotulo>Distribuição por situação</Rotulo>
   {barras.map(b=>{const pct=resumo.total?Math.round(b.valor/resumo.total*100):0;return <View key={b.nome} style={s.blocoBarra}><View style={s.linha}><Text style={s.texto}>{b.nome}</Text><Text style={s.texto}>{b.valor} ({pct}%)</Text></View><View accessibilityRole="progressbar" accessibilityLabel={`${b.nome}: ${pct}%`} accessibilityValue={{min:0,max:100,now:pct}} style={s.fundoBarra}><View style={[s.preenchimento,{width:`${pct}%`}]}/></View></View>;})}
   <Text style={s.texto}>Os números mudam automaticamente conforme a lista e os filtros.</Text><Botao label="Voltar à lista" secundario onPress={voltar}/>
  </View>;
 }
 return <SafeAreaView style={s.tela}><ScrollView contentContainerStyle={s.conteudo} keyboardShouldPersistTaps="handled">
  <View style={s.cabecalho}><Text style={s.marca}>IFMA · PROJETO INTEGRADOR</Text><Text style={s.titulo}>Universo IF Avalia</Text><Text style={s.subtitulo}>Avaliações claras. Aprendizagem acompanhada.</Text></View>
  {tela!=="lista"?<Botao label="← Voltar" secundario onPress={voltar}/>:null}
  {tela==="lista"?lista():null}{tela==="detalhe"?detalhe():null}{tela==="formulario"?formulario():null}{tela==="painel"?painel():null}
  <Text style={s.rodape}>Protótipo acadêmico com dados fictícios. Não registra notas oficiais nem envia dados.</Text>
 </ScrollView></SafeAreaView>;
}

const s=StyleSheet.create({
 tela:{flex:1,backgroundColor:"#F3F7FC"},conteudo:{padding:20,paddingBottom:40},cabecalho:{paddingVertical:20,marginBottom:16,borderBottomWidth:1,borderBottomColor:"#D7E4F1"},
 marca:{color:"#145DA0",fontSize:12,fontWeight:"800",letterSpacing:1},titulo:{color:"#123D63",fontSize:30,fontWeight:"800",marginTop:7},subtitulo:{color:"#40566B",fontSize:15,lineHeight:22,marginTop:8},intro:{color:"#40566B",fontSize:15,lineHeight:23,marginBottom:16},
 acoes:{flexDirection:"row",gap:10,marginBottom:12},flex:{flex:1},botao:{minHeight:48,alignItems:"center",justifyContent:"center",paddingHorizontal:14,paddingVertical:12,borderRadius:9,backgroundColor:"#145DA0",marginVertical:5},botaoSecundario:{backgroundColor:"#FFFFFF",borderWidth:1,borderColor:"#145DA0"},textoBotao:{color:"#FFFFFF",fontSize:14,fontWeight:"800",textAlign:"center"},textoBotaoSecundario:{color:"#145DA0"},pressionado:{opacity:0.78,transform:[{scale:0.99}]},desabilitado:{opacity:0.5},
 filtros:{padding:16,backgroundColor:"#EAF2FA",borderRadius:12,marginVertical:10},rotulo:{color:"#174B78",fontSize:14,fontWeight:"800",marginTop:14,marginBottom:7},campo:{minHeight:48,paddingHorizontal:13,paddingVertical:11,backgroundColor:"#FFFFFF",borderWidth:1,borderColor:"#9BB6D0",borderRadius:8,color:"#172B3A",fontSize:15},multilinha:{minHeight:110},opcoes:{flexDirection:"row",flexWrap:"wrap",gap:8,marginBottom:5},chip:{minHeight:40,justifyContent:"center",paddingHorizontal:13,borderRadius:20,borderWidth:1,borderColor:"#6F91B1",backgroundColor:"#FFFFFF"},chipAtivo:{backgroundColor:"#145DA0",borderColor:"#145DA0"},textoChip:{color:"#174B78",fontSize:13,fontWeight:"700"},textoChipAtivo:{color:"#FFFFFF"},
 contagem:{color:"#40566B",fontSize:13,fontWeight:"700",marginVertical:8},cartao:{padding:17,backgroundColor:"#FFFFFF",borderWidth:1,borderColor:"#D7E4F1",borderLeftWidth:5,borderLeftColor:"#145DA0",borderRadius:11,marginBottom:12},linha:{flexDirection:"row",justifyContent:"space-between",flexWrap:"wrap",gap:8},categoria:{color:"#145DA0",fontSize:11,fontWeight:"800",letterSpacing:0.8},status:{color:"#315B3C",fontSize:12,fontWeight:"800"},tituloCartao:{color:"#123D63",fontSize:18,fontWeight:"800",marginTop:9},texto:{color:"#536A7E",fontSize:14,lineHeight:21,marginTop:6},link:{color:"#145DA0",fontSize:14,fontWeight:"800",marginTop:12},vazio:{padding:24,backgroundColor:"#FFFFFF",borderRadius:12,alignItems:"center",marginVertical:14},cartaoDetalhe:{padding:18,backgroundColor:"#FFFFFF",borderRadius:12,borderWidth:1,borderColor:"#D7E4F1",marginTop:12},tituloDetalhe:{color:"#123D63",fontSize:23,fontWeight:"800",marginTop:8,marginBottom:10},erro:{color:"#A32020",fontSize:14,fontWeight:"700",marginVertical:10},resumo:{flex:1,padding:18,backgroundColor:"#EAF2FA",borderRadius:10},numero:{color:"#123D63",fontSize:28,fontWeight:"800"},blocoBarra:{marginTop:15},fundoBarra:{height:14,backgroundColor:"#DCE7F1",borderRadius:10,overflow:"hidden"},preenchimento:{height:"100%",backgroundColor:"#145DA0",borderRadius:10},rodape:{color:"#61768A",fontSize:11,lineHeight:17,textAlign:"center",marginTop:24}
});
