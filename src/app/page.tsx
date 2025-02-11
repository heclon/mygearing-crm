'use client';

import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../../amplify/data/resource';

import { Amplify } from 'aws-amplify';
import outputs from '../../amplify_outputs.json';
import '@aws-amplify/ui-react/styles.css';
import ECommerce from "@/components/Dashboard/E-commerce";

import DefaultLayout from "@/components/Layouts/DefaultLayout";

Amplify.configure(outputs);


export default function Home() {
  return (
    <>
    <Authenticator>
    {({ signOut, user }) => (    
       <DefaultLayout user={user} signOut={signOut}>
        <ECommerce />
      </DefaultLayout>
      )}
    </Authenticator>
    </>
  );
}
