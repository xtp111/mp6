"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import styled from "styled-components";

const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20px;
`;

const Card = styled.div`
  width: 400px;
  background-color: white;
  border-radius: 10px;
  padding: 30px;
  border: 1px solid #ddd;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 20px;
  font-size: 22px;
  color: #333;
`;

const ErrorText = styled.p`
  color: red;
  margin-bottom: 15px;
  font-size: 14px;
`;

const ProfileWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const UserName = styled.p`
  font-size: 18px;
  font-weight: bold;
  color: #333;
`;

const UserEmail = styled.p`
  font-size: 14px;
  color: #666;
`;

const SignOutButton = styled(Link)`
  margin-top: 10px;
  padding: 8px 20px;
  border: 1px solid #ddd;
  border-radius: 5px;
  color: #333;
  text-decoration: none;
  font-size: 14px;

  &:hover {
    background-color: #eee;
  }
`;

const LoginButton = styled.a`
  display: block;
  text-align: center;
  padding: 12px;
  background-color: #4285f4;
  color: white;
  border-radius: 5px;
  text-decoration: none;
  font-size: 15px;

  &:hover {
    background-color: #3367d6;
  }
`;

function HomeContent() {
  const searchParams = useSearchParams();

  const name = searchParams.get("name");
  const email = searchParams.get("email");
  const picture = searchParams.get("picture");
  const error = searchParams.get("error");

  const isLoggedIn = name && email;

  return (
    <PageWrapper>
      <Card>
        <Title>OAuth Demo</Title>

        {error && <ErrorText>Error: {error}</ErrorText>}

        {isLoggedIn ? (
          <ProfileWrapper>
            {picture && (
              <Image
                src={picture}
                alt="profile picture"
                width={80}
                height={80}
                style={{ borderRadius: "50%" }}
                referrerPolicy="no-referrer"
                unoptimized
              />
            )}
            <UserName>{name}</UserName>
            <UserEmail>{email}</UserEmail>
            <SignOutButton href="/">Sign Out</SignOutButton>
          </ProfileWrapper>
        ) : (
          <LoginButton href="/api/auth/login">
            Sign in with Google
          </LoginButton>
        )}
      </Card>
    </PageWrapper>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <HomeContent />
    </Suspense>
  );
}
