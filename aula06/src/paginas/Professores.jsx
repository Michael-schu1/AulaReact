import { useState, useEffect } from "react";

import { Link, useParams } from "react-router-dom";

import {supabase} from "./supabase";


export default function Professores()
{
    const { codigo } = useParams();

  



 
  return (
    <div>
      <h1>AAAAA</h1>      

      <div className="conteudo">

          

          <p>
            <Link to="/">Voltar</Link>
          </p>
      </div>
    </div>
  )
}