'use client';

import ECommerce from "@/components/Dashboard/E-commerce";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { Authenticator } from '@aws-amplify/ui-react';
import { Amplify } from 'aws-amplify';
import outputs from '../../amplify_outputs.json';
import './auth-wrapper.css';
import '@aws-amplify/ui-react/styles.css';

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
