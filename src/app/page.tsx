'use client';

import { Authenticator } from '@aws-amplify/ui-react';
import { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../../amplify/data/resource';

import { Amplify } from 'aws-amplify';
import outputs from '../../amplify_outputs.json';
import './auth-wrapper.css';
import '@aws-amplify/ui-react/styles.css';
import ECommerce from "@/components/Dashboard/E-commerce";

import DefaultLayout from "@/components/Layouts/DefaultLayout";

Amplify.configure(outputs);


export default function Home() {
  return (
    <>
    <Authenticator
      className="auth-wrapper">
    {({ signOut, user }) => (    
       <DefaultLayout user={user} signOut={signOut}>
        <ECommerce />
      </DefaultLayout>
      )}
    </Authenticator>
    </>
  );
}
