import { useState, useEffect } from "react";

import { Link, useParams } from "react-router-dom";

import {supabase} from "./supabase";


export default function Relatorio()
{

    const { codigo } = useParams();

  


 
  return (
    <div>
      <h1>aaa</h1>      

      <div className="conteudo">

          

          <p>
            <Link to="/">Voltar</Link>
          </p>
      </div>
    </div>
  )
}